import sys
import os
sys.path.append(os.path.join(os.path.dirname(__file__), '..', 'backend'))

from database import SessionLocal, init_db, Job, Flashcard

def init_sample_data():
    init_db()
    db = SessionLocal()
    
    try:
        existing_jobs = db.query(Job).count()
        if existing_jobs > 0:
            print("Sample data already exists, skipping initialization")
            return
        
        pm_job = Job(name="产品经理")
        db.add(pm_job)
        db.flush()
        
        pm_flashcards = [
            Flashcard(
                question="说出产品经理最核心的3个能力，你具备什么？你的不足？",
                framework="1. 核心三力（需求洞察力、产品落地力、跨部门推动力）\n2. 我的优势（UI/UX复合背景带来的体验把控、偏分析型的严谨逻辑）\n3. 我的不足（底层技术视角的局限，以及我的实战补救措施）",
                answer="我认为产品经理最核心的3个能力是：需求洞察力、产品落地力（包含设计与交付）以及跨部门推动力。\n\n我的核心优势在于复合背景带来的极强落地力与严谨逻辑。兼具产品与UI/UX设计视角的经历，让我在推进功能时，不仅能输出清晰严谨的PRD，还能直接把控最终的交互美感和极简体验。我做事偏向谨慎分析型，在前期需求论证时会思考得比较深，避免资源浪费。\n\n我的不足在于，我不是纯底层技术或算法背景出身，面对当下复杂的AI底层逻辑时偶尔会觉得视野不够深。但我目前的补救方案是，积极投入到效率工具的实际业务线中，通过直接主导“AI闪卡”、“文档分析”等具体项目的落地，从应用层反向补齐对技术边界的理解。",
                mastery="untested",
                job_id=pm_job.id
            ),
            Flashcard(
                question="某天你负责的产品核心转化率突然下降了20%，你该如何排查问题？",
                framework="1. 确认数据真实性（数据通道坏了？统计口径变了？）\n2. 排除外部因素（节假日、竞品大促、政策变化）\n3. 内部因素排查（技术Bug、新版本发布、运营活动结束）\n4. 维度下钻拆解（按终端/渠道/新老用户/漏斗转化节点拆解）",
                answer="第一步是“验真”。我会先找数据开发确认底层数据流是否有问题，或者埋点有没有掉。\n第二步看“外部环境”。是不是最近有长假？是不是核心竞品搞了大规模补贴？\n第三步查“内部变动”。去查发版记录，最近是否有前端或后端的上线？是否有影响该链路的运营活动刚好结束或配置配错？或者接口响应时间变慢导致用户流失？\n第四步做“多维下钻”。如果整体下降，我会按漏斗（是哪一步跳出率激增）、按渠道（是所有渠道还是单一渠道崩盘）、按终端（iOS/Android/Web）、按用户画像（新用户还是老用户）进行交叉拆解，定位到最细粒度的问题后，再拉上对应研发/运营解决。",
                mastery="untested",
                job_id=pm_job.id
            ),
            Flashcard(
                question="你目前有关注产品的动态是什么？你最近有没有玩到比较有趣的产品？",
                framework="1. 关注动态（AI 深度重塑教育与生产力工具生态）\n2. 有趣产品（结合 AI 与极致交互的效率工具，如 Notion 或新形态垂类笔记）\n3. 启发思考（如何将 AI 无缝融入用户原生工作流）",
                answer="我近期高度关注的动态是：AI 技术正在从“尝鲜噱头”走向深度重塑教育与生产力工具的底层生态。\n\n最近我觉得比较有趣的，除了像 Notion 这样把极简风格和 AI 融合得很好的头部产品外，还有一些在特定学习场景做透的工具。比如它们能把枯燥的文档阅读、自动复习规划做得很轻量、很直觉。\n\n这些产品给我的最大启发是：AI 不应该是一个生硬的对话框，而应该融入原生的工作流。这直接影响了我现在的产品规划思路——比如在思考怎样把 PDF 标注、手写笔记、音视频同步和 AI 自动提取知识点结合起来，再用一些带有温度的设计（比如手绘风的小勋章奖励）包装，让原本沉闷的效率工具变得真正好用且能留住用户。",
                mastery="untested",
                job_id=pm_job.id
            ),
            Flashcard(
                question="如何衡量一个新上线的功能是否成功？",
                framework="1. 上线前：确立目标（定义成功标准，核心指标/北极星指标）\n2. 上线后：看正向核心指标（渗透率、转化率、留存率、使用频次）\n3. 上线后：防守负向指标（客诉率、卸载率、是否 cannibalize/蚕食了原有核心功能的流量）\n4. 财务/商业指标（如果是商业化功能，看ARPU、LTV、ROI）",
                answer="衡量功能成功与否，工作在上线前就该开始了。我会先明确这个功能的核心价值假设，并据此设定一个绝对的成功指标（比如：上线后2周内功能渗透率达到15%，核心转化率提升2%）。\n上线后，我会重点观察几类指标：\n第一是正向表现指标，包括用户有多少人用了（渗透率），用了之后是否完成了目标动作（转化率），以及他们明天还会不会来用（留存和复购）。\n第二是必须紧盯负向监控指标。我们要确保这个功能没有严重影响系统性能，没有引发大量客服投诉，而且最关键的是，它没有过度“吸血”原有其他更重要功能的流量。\n最后，我会结合这些数据出一份复盘报告，如果达标就继续放大资源迭代，如果不达标就分析原因进行优化甚至下线处理。",
                mastery="untested",
                job_id=pm_job.id
            )
        ]
        
        for card in pm_flashcards:
            db.add(card)
        
        fe_job = Job(name="前端开发")
        db.add(fe_job)
        db.flush()
        
        fe_flashcards = [
            Flashcard(
                question="请解释一下 React 中的虚拟 DOM？",
                framework="1. 概念（用 JS 对象模拟真实 DOM）\n2. 优势（批量更新、跨平台）\n3. 核心机制（Diff算法，同层比较）",
                answer="虚拟 DOM 本质上是一个 JS 对象，是对真实 DOM 的轻量级抽象。它的主要优势不是绝对速度最快，而是在保证足够性能的前提下，提供了声明式的开发方式和跨平台能力。React通过比较前后两棵虚拟 DOM 树的差异（Diff算法），并将差异批量更新到真实 DOM 上，避免了频繁低效的真实 DOM 操作。",
                mastery="untested",
                job_id=fe_job.id
            )
        ]
        
        for card in fe_flashcards:
            db.add(card)
        
        db.commit()
        print("Sample data initialized successfully!")
        
    except Exception as e:
        db.rollback()
        print(f"Error initializing sample data: {e}")
        raise
    finally:
        db.close()

if __name__ == "__main__":
    init_sample_data()
